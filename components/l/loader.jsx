import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ex3snydqd.css';
import '../../css/k/kkf2a4b9v.css';
import '../../css/a/afk473bkw.css';
import '../../css/x/xl8bbb-0y.css';
import '../../css/r/rtcoo1xzq.css';
import '../../css/q/qc667jt_q.css';
import '../../css/k/kernqrblr.css';
import '../../css/h/h-z019b-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ex3snydqd"/><path class="kkf2a4b9v"/><path class="afk473bkw"/><path class="xl8bbb-0y"/><path class="rtcoo1xzq"/><path class="qc667jt_q"/><path class="kernqrblr"/><path class="h-z019b-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:loader"} {...others} />);
}

export default Component;
