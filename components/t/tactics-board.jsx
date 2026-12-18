import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rjkgki88s.css';
import '../../css/s/s3fgeycus.css';
import '../../css/i/i6g3edcse.css';
import '../../css/z/zybehh0bi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rjkgki88s"/><circle class="s3fgeycus"/><path class="i6g3edcse"/><path class="zybehh0bi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tactics-board"} {...others} />);
}

export default Component;
