import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kof7cbc3v.css';
import '../../css/i/id5zqsbzk.css';
import '../../css/f/fqen3cb4s.css';
import '../../css/m/mvu9pobrf.css';
import '../../css/f/frmvewkfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kof7cbc3v"/><path class="id5zqsbzk"/><path class="fqen3cb4s"/><path class="mvu9pobrf"/><path class="frmvewkfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:air-conditioner"} {...others} />);
}

export default Component;
