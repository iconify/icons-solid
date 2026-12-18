import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/p/p89m5wbdp.css';
import '../../css/y/yg1zdibzt.css';
import '../../css/m/m-fx9dber.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="p89m5wbdp"/><path class="yg1zdibzt"/></g><path class="m-fx9dber"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:filter-vertical-contrast"} {...others} />);
}

export default Component;
