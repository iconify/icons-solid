import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/u/u_n1pgzkl.css';
import '../../css/u/uwzuyzbwn.css';
import '../../css/w/w3kz4f0dz.css';
import '../../css/b/br2u1pbth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="u_n1pgzkl"/><path class="uwzuyzbwn"/><path class="w3kz4f0dz"/><path class="br2u1pbth"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:music-square"} {...others} />);
}

export default Component;
