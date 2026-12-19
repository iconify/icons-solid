import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b2k5npb9d.css';
import '../../css/f/faxnh5ezr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b2k5npb9d"/><path class="faxnh5ezr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lovely-broken"} {...others} />);
}

export default Component;
