import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eonupub7l.css';
import '../../css/d/d4shaab4x.css';
import '../../css/g/giz7zcbvw.css';
import '../../css/f/fye8cd28g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eonupub7l"/><path class="d4shaab4x"/><path class="giz7zcbvw"/><path class="fye8cd28g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:futures"} {...others} />);
}

export default Component;
