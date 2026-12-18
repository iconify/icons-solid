import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b450hmbhu.css';
import '../../css/i/igkouz9xx.css';
import '../../css/t/t8xvj7p_g.css';
import '../../css/g/gp3x-m3xi.css';
import '../../css/x/xle4slbkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b450hmbhu"/><path class="igkouz9xx"/><path class="t8xvj7p_g"/><path class="gp3x-m3xi"/><path class="xle4slbkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:coin"} {...others} />);
}

export default Component;
