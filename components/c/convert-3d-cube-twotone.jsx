import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';
import '../../css/b/bhqm0kbaw.css';
import '../../css/h/hpr3nebka.css';
import '../../css/y/ye320i6gg.css';
import '../../css/u/uw6biobcr.css';
import '../../css/a/a814utcfj.css';
import '../../css/s/srmo5rbbb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dmnwtybho"/><path class="jkpt-f00q"/><path class="bhqm0kbaw"/><path class="hpr3nebka"/><path class="ye320i6gg"/><path class="uw6biobcr"/><path class="a814utcfj"/><path class="srmo5rbbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-3d-cube-twotone"} {...others} />);
}

export default Component;
