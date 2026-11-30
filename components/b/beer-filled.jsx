import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ayo4ymb7d.css';
import '../../css/m/muq-gx_8y.css';
import '../../css/z/zik6gtb1g.css';
import '../../css/j/j1313t3eg.css';
import '../../css/o/ol1hr0bdl.css';
import '../../css/t/tznaduiaa.css';
import '../../css/a/aozpr5jui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGocZ70cXi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ayo4ymb7d"/><path class="muq-gx_8y"/></mask><g mask="url(#SVGocZ70cXi)"><path class="zik6gtb1g"/><path class="j1313t3eg"/><path class="ol1hr0bdl"/></g><path class="tznaduiaa"/><path class="aozpr5jui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beer-filled"} {...others} />);
}

export default Component;
