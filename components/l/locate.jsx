import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v93aebb5f.css';
import '../../css/z/z866mjqpt.css';
import '../../css/o/o21hzcbyr.css';
import '../../css/u/ulyssebwi.css';
import '../../css/o/o9e2nybih.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="v93aebb5f"/><path class="z866mjqpt"/><path class="o21hzcbyr"/><path class="ulyssebwi"/><path class="o9e2nybih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:locate"} {...others} />);
}

export default Component;
