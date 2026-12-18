import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-a86b9uj.css';
import '../../css/m/mkq3r1bzw.css';
import '../../css/r/rmip85brw.css';
import '../../css/y/yfc_noj1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="z-a86b9uj"><path class="mkq3r1bzw"/><path class="rmip85brw"/></g><path class="yfc_noj1s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:map-duo-stroke"} {...others} />);
}

export default Component;
