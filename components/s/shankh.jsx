import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/s587tjl0o.css';
import '../../css/z/zm2tqn4ht.css';
import '../../css/s/s03lj6yzh.css';
import '../../css/r/rpperw6rr.css';
import '../../css/y/y3o6t6b0p.css';
import '../../css/j/j_wnd6b9m.css';
import '../../css/a/afnwsebxv.css';
import '../../css/a/a7z2edc3j.css';
import '../../css/j/jbhpkd17y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="s587tjl0o"/><path class="wm-a zm2tqn4ht"/><path class="s03lj6yzh wm-shine"/><path class="rpperw6rr wm-k"/><path class="wm-k y3o6t6b0p"/><path class="j_wnd6b9m wm-a"/><path class="afnwsebxv"/><path class="a7z2edc3j"/><path class="jbhpkd17y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shankh"} {...others} />);
}

export default Component;
