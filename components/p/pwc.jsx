import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cbrnn3pnr.css';
import '../../css/g/gstbv67ds.css';

const viewBox = {"width":359.39,"height":173.84,"left":0.54,"top":5.5};
const content = `<path class="cbrnn3pnr"/><path class="gstbv67ds"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:pwc"} {...others} />);
}

export default Component;
