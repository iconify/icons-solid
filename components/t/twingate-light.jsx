import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b_gdbu8ii.css';

const viewBox = {"width":12,"height":20};
const content = `<path clip-rule="evenodd" class="b_gdbu8ii"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:twingate-light"} {...others} />);
}

export default Component;
