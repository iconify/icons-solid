import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/zqwur5xla.css';
import '../../css/g/gwxz1lori.css';
import '../../css/h/hlmxu9biy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="zqwur5xla"/><path class="gwxz1lori"/><path class="hlmxu9biy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:finger-cricle-broken"} {...others} />);
}

export default Component;
