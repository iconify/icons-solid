import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ng5lajzoi.css';
import '../../css/g/gkgdm6btz.css';
import '../../css/b/bmn2b7kxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ng5lajzoi"/><path class="gkgdm6btz"/><path class="bmn2b7kxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:next-broken"} {...others} />);
}

export default Component;
