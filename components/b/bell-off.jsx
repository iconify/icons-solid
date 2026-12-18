import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/inbjtrb-l.css';
import '../../css/u/uwx1igfxn.css';
import '../../css/s/s3mbff3jb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="inbjtrb-l"/><path class="uwx1igfxn"/><path class="s3mbff3jb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bell-off"} {...others} />);
}

export default Component;
