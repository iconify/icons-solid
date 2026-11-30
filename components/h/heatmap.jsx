import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/j/j28tnqfkg.css';
import '../../css/k/kjk4-r3qt.css';
import '../../css/e/e9crp2bbt.css';
import '../../css/e/e3476t5rj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="j28tnqfkg"/><path class="kjk4-r3qt"/><path class="e9crp2bbt"/><path class="e3476t5rj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:heatmap"} {...others} />);
}

export default Component;
