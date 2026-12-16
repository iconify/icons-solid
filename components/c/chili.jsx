import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pzsdrxefw.css';
import '../../css/h/h4o80cbiw.css';
import '../../css/c/cx402cxwi.css';
import '../../css/g/gmvaie4wm.css';
import '../../css/j/jnod4zw_s.css';
import '../../css/o/o997jgb-u.css';
import '../../css/a/a9rlmnb4c.css';
import '../../css/a/ar8ik3y7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pzsdrxefw wm-a"/><path class="h4o80cbiw wm-a"/><path class="cx402cxwi wm-a"/><path class="gmvaie4wm wm-k"/><path class="jnod4zw_s wm-k"/><path class="o997jgb-u wm-k"/><path class="a9rlmnb4c wm-shine"/><path class="ar8ik3y7x wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:chili"} {...others} />);
}

export default Component;
