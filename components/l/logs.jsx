import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zzmfhhbxf.css';
import '../../css/w/w7j8_bchm.css';
import '../../css/r/rfu82bbcq.css';
import '../../css/a/arblixs8w.css';
import '../../css/o/oezogxsre.css';
import '../../css/x/x6prnob5l.css';
import '../../css/e/eryatkb2b.css';
import '../../css/f/f2m4wubik.css';
import '../../css/o/ojbs-udmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zzmfhhbxf"/><path class="w7j8_bchm"/><path class="rfu82bbcq"/><path class="arblixs8w"/><path class="oezogxsre"/><path class="x6prnob5l"/><path class="eryatkb2b"/><path class="f2m4wubik"/><path class="ojbs-udmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:logs"} {...others} />);
}

export default Component;
