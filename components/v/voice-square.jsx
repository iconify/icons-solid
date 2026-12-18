import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kq24cbcdv.css';
import '../../css/d/d4jw7pbqm.css';
import '../../css/k/kd2nhv--c.css';
import '../../css/n/nfpj40bvx.css';
import '../../css/i/ixa6dpe0e.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kq24cbcdv"/><path class="d4jw7pbqm"/><path class="kd2nhv--c"/><path class="nfpj40bvx"/><path class="ixa6dpe0e"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:voice-square"} {...others} />);
}

export default Component;
