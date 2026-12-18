import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f10_rq6_q.css';
import '../../css/l/lafs3jbfc.css';
import '../../css/q/qt0v2vl9m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f10_rq6_q"/><path class="lafs3jbfc"/><path class="qt0v2vl9m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:graduation-cap"} {...others} />);
}

export default Component;
