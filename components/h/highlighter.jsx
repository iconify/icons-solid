import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuav60sir.css';
import '../../css/g/gnocy0ucx.css';
import '../../css/v/v-vcjgutw.css';
import '../../css/z/zsnuxjbxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uuav60sir"/><path class="gnocy0ucx"/><path class="v-vcjgutw"/><path class="zsnuxjbxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:highlighter"} {...others} />);
}

export default Component;
