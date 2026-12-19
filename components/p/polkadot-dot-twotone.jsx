import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/au1ddn18j.css';
import '../../css/q/qe-z6v67k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="au1ddn18j"/><path class="qe-z6v67k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polkadot-dot-twotone"} {...others} />);
}

export default Component;
