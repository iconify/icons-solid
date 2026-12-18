import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ugrehebes.css';
import '../../css/g/g2mwnfb5d.css';
import '../../css/a/abo7geoua.css';
import '../../css/v/vgd79abqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ugrehebes"/><path class="g2mwnfb5d"/><path class="abo7geoua"/><path class="vgd79abqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:balloon"} {...others} />);
}

export default Component;
