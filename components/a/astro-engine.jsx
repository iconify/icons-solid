import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jeot6faxm.css';
import '../../css/s/sgq0b97yy.css';
import '../../css/b/btzfeyvvf.css';

const viewBox = {"width":280,"height":280,"left":186,"top":350};
const content = `<rect class="jeot6faxm"/><path class="sgq0b97yy"/><path class="btzfeyvvf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:astro-engine"} {...others} />);
}

export default Component;
