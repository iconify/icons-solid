import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ut_iwotvj.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/c/c6yi073bn.css';
import '../../css/s/sb7rapndt.css';
import '../../css/n/nojx4mbhp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ut_iwotvj"/><path class="s7ohnhblw"/><path class="c6yi073bn"/><path class="sb7rapndt"/><path class="nojx4mbhp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-check"} {...others} />);
}

export default Component;
