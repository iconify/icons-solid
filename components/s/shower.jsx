import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ucnhjkz9v.css';
import '../../css/j/jllgdvays.css';
import '../../css/a/alrkkpbqf.css';
import '../../css/x/x41rbmuwt.css';
import '../../css/b/b-3icj0bg.css';
import '../../css/m/mxdxn-bop.css';
import '../../css/t/tqxibvbri.css';
import '../../css/j/j7k96ybxo.css';
import '../../css/m/mmx2-x7si.css';
import '../../css/r/rntd2abum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ucnhjkz9v"/><path class="jllgdvays"/><path class="alrkkpbqf"/><path class="x41rbmuwt"/><path class="b-3icj0bg"/><path class="mxdxn-bop"/><path class="tqxibvbri"/><path class="j7k96ybxo"/><path class="mmx2-x7si"/><path class="rntd2abum"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shower"} {...others} />);
}

export default Component;
