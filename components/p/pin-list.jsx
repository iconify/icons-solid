import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7u_mbc2e.css';
import '../../css/i/itif2vo7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c7u_mbc2e"/><path class="itif2vo7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pin-list"} {...others} />);
}

export default Component;
