import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n7k4kcc7c.css';
import '../../css/k/kjr8fkb8e.css';
import '../../css/k/kq3a91jng.css';

const viewBox = {"width":126,"height":57};
const content = `<g class="n7k4kcc7c"><path clip-rule="evenodd" class="kjr8fkb8e"/><path class="kq3a91jng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:be-my-eyes"} {...others} />);
}

export default Component;
