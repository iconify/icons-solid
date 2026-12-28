import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cogcpeubz.css';
import '../../css/s/s5f566b_c.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/a/a6n5bccha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cogcpeubz"/><path class="s5f566b_c"/><path class="wu65xvbhm"/><path class="a6n5bccha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-cart"} {...others} />);
}

export default Component;
