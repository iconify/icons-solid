import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jcx3lscph.css';

const viewBox = {"width":1251.74,"height":754.67};
const content = `<path class="jcx3lscph"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:docker-dark"} {...others} />);
}

export default Component;
