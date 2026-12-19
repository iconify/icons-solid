import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fng6irbns.css';
import '../../css/z/zfhvl7bwy.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fq64fbbco.css';
import '../../css/n/n7s-nrogk.css';
import '../../css/c/clzk-178l.css';

const viewBox = {"width":24,"height":24};
const content = `<mask id="SVGiYzhyc6e" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="zfhvl7bwy"/></mask><g class="ft5dv1b6b"><g mask="url(#SVGiYzhyc6e)"><path class="fq64fbbco"/></g><path class="n7s-nrogk"/><path class="clzk-178l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hourglass-bold"} {...others} />);
}

export default Component;
