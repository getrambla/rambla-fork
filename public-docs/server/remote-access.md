---
title: Remote access
description: Connect a Rambla client to your daemon through SSH, the Rambla relay, or Tailscale.
nav: Remote access
order: 62
category: Server
---

# Remote access

Rambla clients connect to the daemon running on your computer or server. Rambla Desktop and the CLI can tunnel through SSH, while mobile, desktop, and web clients can connect through the Rambla relay or directly over Tailscale.

For daemon-to-daemon links that run agents across machines, use [Connected hosts](/docs/server/connected-hosts). For event-driven agents triggered by GitHub, Slack, or Discord, use [Hub](/docs/hub).

| Transport                     | Best for                           | Open ports required | End-to-end encryption                                         |
| ----------------------------- | ---------------------------------- | ------------------- | ------------------------------------------------------------- |
| [SSH](#ssh)                   | Desktop and CLI to Linux/macOS box | SSH port only       | SSH transport                                                 |
| [Rambla relay](#rambla-relay) | Phone and desktop from anywhere    | None (outbound)     | [End-to-end encrypted relay](/docs/security/relay-encryption) |
| [Tailscale](#tailscale)       | Direct LAN or tailnet access       | Tailnet only        | WireGuard via Tailscale                                       |

## SSH

SSH transport connects to an existing daemon through your local OpenSSH client. It does not install, start, or configure Rambla on the remote host.

Before connecting:

1. Start the Rambla daemon on the remote host.
2. Confirm `ssh user@host` succeeds with an SSH key or agent. Rambla runs non-interactive SSH and follows your OpenSSH configuration.

Pass an `ssh://` URI to `--host` in the CLI:

```bash
rambla --host ssh://user@host ls -a
```

Rambla expects the remote daemon at `127.0.0.1:6767`. The port in the SSH URL is the SSH server port:

```bash
rambla --host ssh://user@host:2222 ls -a
```

Set a non-default remote daemon port with `daemonPort`:

```bash
rambla --host 'ssh://user@host?daemonPort=7777' ls -a
```

Place `--host` before the subcommand. `rambla daemon status` inspects the local home, so run `rambla --host ssh://user@host daemon status` to inspect a remote daemon. Commands such as `rambla --host ssh://user@host run --cwd /path/on/remote ...` require a working directory that exists on the remote host.

In Rambla Desktop, open **Settings → Add host → Remote SSH** and enter the same `ssh://` destination, including `:port` or `?daemonPort=` when they differ from the defaults.

If the remote daemon has a password, enter it in **Daemon password**. Rambla saves it with the host profile and sends it on each connection, matching direct TCP connections. SSH authentication remains key-based, and Rambla never prompts for an SSH password.

## Rambla relay

The Rambla relay lets your phone and desktop reach a daemon behind NAT or a firewall without VPN configuration or port forwarding. The daemon opens an outbound connection through the [end-to-end encrypted relay](/docs/security/relay-encryption), so the relay cannot read or alter traffic.

Relay is disabled on new installations until you enable it.

### Enable relay from Rambla Desktop

1. Open **Settings → your host → Devices**.
2. Under **Ways to connect**, turn on **Relay**.
3. Select **Connect another device**.
4. Scan the QR code with Rambla on your phone, or copy the pairing link and paste it into the phone app.

Turning **Relay** off disconnects the devices that use it. Rambla lists them and asks first.

### Enable relay from the CLI

Enable relay and print the pairing QR code and link:

```bash
rambla daemon pair --relay
```

Once relay is enabled, run `rambla daemon pair` at any time to print the QR code and pairing link again. Scan the QR code with Rambla on your phone, or select **Paste pairing link** in the phone app.

Treat the pairing link and QR code like a secret. To require additional authentication beyond possession of the pairing link, configure a [daemon password](/docs/server/access-and-permissions#daemon-password) or enable [access control](/docs/server/access-and-permissions#access-control).

### Use your own relay

If you run your own Rambla relay, point the daemon at it:

```bash
rambla daemon config set daemon.relay.endpoint wss://relay.example.com
rambla daemon pair --relay
```

The daemon applies the address without a restart and disconnects clients that are connected through the old relay. Devices paired with the old address cannot follow the daemon to the new one, so pair them again with the new link. The relay must answer at `/ws` on the root of its host; an address with any other path is refused.

`rambla daemon status` shows whether the daemon is connected to the relay, and the error when it is not.

To edit `config.json` yourself instead, set the address and run `rambla daemon reload`:

```json
{
  "daemon": {
    "relay": {
      "enabled": true,
      "endpoint": "relay.example.com:443"
    }
  }
}
```

For a container or a service that you configure through the environment, set `RAMBLA_RELAY_ENDPOINT=wss://relay.example.com` for `rambla daemon run`. A setting that comes from the environment wins over `config.json`, and `rambla daemon config` refuses to change it while the daemon runs.

#### TLS

A `wss://` or `https://` address uses TLS, and a `ws://` or `http://` address does not. Without a scheme, port 443 uses TLS and other ports do not, except that a public endpoint on another port follows the daemon's TLS setting.

Use `wss://` with a certificate that your devices trust. The web app at `https://app.rambla.sh` cannot connect to a plain `ws://` relay, so keep `ws://` for testing.

`RAMBLA_RELAY_USE_TLS`, then `daemon.relay.useTls` in `config.json`, override what the address implies. Check them if `RAMBLA_RELAY_ENDPOINT` does not use the TLS setting you expect.

#### A different address for other devices

Behind Docker or a reverse proxy, the daemon and your phone may reach the same relay at different addresses. Set the address that your phone uses as the public endpoint:

```bash
rambla daemon config set daemon.relay.endpoint ws://relay:8787
rambla daemon config set daemon.relay.publicEndpoint wss://relay.example.com
```

The environment variable is `RAMBLA_RELAY_PUBLIC_ENDPOINT`. Pairing links carry the public endpoint. See the [`daemon.relay` settings](/docs/reference/configuration) for every option.

#### Return to the hosted relay

```bash
rambla daemon config unset daemon.relay.endpoint
```

This also removes the public endpoint and both TLS settings, so the daemon uses `relay.rambla.sh:443` again. Pair your devices again.

## Tailscale

Install [Tailscale](https://tailscale.com/download) on the daemon machine and your phone, and sign in to the same tailnet on both devices.

1. On a device already connected to the host, open **Settings → your host → Devices**.
2. Turn on **Tailscale** and copy the address.
3. In Rambla on your phone, open **Settings → Add host → Direct connection**.
4. Enter the IP address in **Host** and the port number in **Port**. Leave **Use SSL** off, then select **Connect**.

If the host is already paired through the relay, Rambla adds the direct Tailscale connection to the same host profile.

To open Rambla in a browser over HTTPS on your tailnet or a public domain, configure the [self-hosted web UI](/docs/server/web-ui).

## Troubleshooting

- **SSH authentication failed**: Run `ssh user@host` in a terminal and fix the key, SSH agent, host key, or `~/.ssh/config` entry there. Rambla does not prompt for SSH passwords.
- **SSH connects, but Rambla is refused**: Run `rambla daemon status` on the remote host. SSH transport does not start the daemon automatically.
- **SSH connects, but Rambla reports "Password required"**: The remote daemon requires a password. Remove the SSH connection from the host and add it again with the password in **Daemon password**.
- **Connection timed out**: Confirm Tailscale is connected on both devices and that you entered the daemon machine's Tailscale IP address.
- **Connection refused**: Run `rambla daemon status` on the host and confirm the daemon is listening on the expected IP address and port.
- **Configuration change has no effect**: Run `rambla daemon reload`. If the command reports that a changed setting requires a restart (such as `daemon.listen`), run `rambla daemon restart`.
