import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x1m-w5gws.css';
import '../../css/m/mckknbc3t.css';
import '../../css/x/xqsmfkbfq.css';
import '../../css/f/f35rofljj.css';
import '../../css/z/zk3522bip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow x1m-w5gws"/><path class="mckknbc3t wm-shadow"/><path class="xqsmfkbfq"/><path class="f35rofljj"/><path class="zk3522bip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:square-split-horizontal"} {...others} />);
}

export default Component;
