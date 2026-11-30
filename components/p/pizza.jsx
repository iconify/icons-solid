import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v86rl7j5i.css';
import '../../css/w/walzljbwr.css';
import '../../css/s/seelulchp.css';
import '../../css/j/jp6q1gb1v.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGYDsQibSQ" clipPathUnits="userSpaceOnUse"><path class="v86rl7j5i"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="walzljbwr"/><g clip-path="url(#SVGYDsQibSQ)" transform="translate(-.664 -.664)scale(1.083)"><path class="seelulchp"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="jp6q1gb1v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:pizza"} {...others} />);
}

export default Component;
