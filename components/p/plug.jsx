import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xh0sv_2lz.css';
import '../../css/c/cu6lhpz_l.css';
import '../../css/o/om3yp8_ls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xh0sv_2lz"/><path class="cu6lhpz_l"/><path class="om3yp8_ls"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:plug"} {...others} />);
}

export default Component;
