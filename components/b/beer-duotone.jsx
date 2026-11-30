import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v_wzracbr.css';
import '../../css/o/ol1hr0bdl.css';
import '../../css/t/tznaduiaa.css';
import '../../css/i/iiqs2_7xi.css';
import '../../css/q/qn21uclav.css';
import '../../css/a/aozpr5jui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v_wzracbr"/><path class="ol1hr0bdl"/><path class="tznaduiaa"/><path class="iiqs2_7xi"/><path class="qn21uclav"/><path class="ol1hr0bdl"/><path class="aozpr5jui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beer-duotone"} {...others} />);
}

export default Component;
