import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/hn_k653ni.css';
import '../../css/t/tvdqjlbqa.css';
import '../../css/t/to83m3b4m.css';
import '../../css/r/r1cyetbht.css';
import '../../css/w/whb412bvg.css';
import '../../css/m/m3796wbep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="hn_k653ni"/><path class="tvdqjlbqa"/><path class="to83m3b4m"/><path class="r1cyetbht"/><path class="whb412bvg"/><path class="m3796wbep"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:locate-off"} {...others} />);
}

export default Component;
