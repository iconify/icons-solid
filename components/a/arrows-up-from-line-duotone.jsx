import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/ht6w4n0zi.css';
import '../../css/r/rqknqyhsx.css';
import '../../css/d/dqwme0s9i.css';
import '../../css/a/a34wwc-8t.css';
import '../../css/c/cv2l72z1l.css';
import '../../css/n/n9xw5xb3v.css';
import '../../css/h/h_pu5qcqq.css';
import '../../css/w/wblbbebwg.css';
import '../../css/e/eym9bw7tr.css';
import '../../css/u/uih_zvhtv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ht6w4n0zi"/><path class="rqknqyhsx"/><path class="dqwme0s9i"/><path class="a34wwc-8t"/><path class="cv2l72z1l"/><path class="n9xw5xb3v"/><path class="h_pu5qcqq"/><path class="wblbbebwg"/><path class="eym9bw7tr"/><path class="uih_zvhtv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrows-up-from-line-duotone"} {...others} />);
}

export default Component;
