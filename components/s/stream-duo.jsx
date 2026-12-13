import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/upygahy5q.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pmi3f2bes.css';
import '../../css/e/e9vju1obj.css';
import '../../css/b/b10q14v_h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary upygahy5q"/><g class="dt0cm9dhy primary"><path class="pmi3f2bes"/><path class="e9vju1obj"/><path class="b10q14v_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:stream-duo"} {...others} />);
}

export default Component;
