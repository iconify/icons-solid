import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o6g-m_b8u.css';
import '../../css/o/o9t6-lbwf.css';
import '../../css/e/er58-uldv.css';
import '../../css/h/hz_5sybdd.css';
import '../../css/w/wpq428rnj.css';
import '../../css/u/uquy6klzo.css';
import '../../css/t/tvbcdk6hc.css';
import '../../css/b/bk6mb3bme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG5WK8jR6O" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o6g-m_b8u"/><path class="o9t6-lbwf"/></mask><g mask="url(#SVG5WK8jR6O)"><path class="er58-uldv"/><path class="hz_5sybdd"/><path class="wpq428rnj"/></g><path class="uquy6klzo"/><path class="tvbcdk6hc"/><path class="bk6mb3bme"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:blender-filled"} {...others} />);
}

export default Component;
