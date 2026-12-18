import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eh2macc3n.css';
import '../../css/e/ezo9283as.css';
import '../../css/t/tkykc6bws.css';
import '../../css/p/p40xltboa.css';
import '../../css/k/k5zmd0b7k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eh2macc3n"/><path class="ezo9283as"/><path class="tkykc6bws"/><path class="p40xltboa"/><path class="k5zmd0b7k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wardrobe"} {...others} />);
}

export default Component;
