import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y39lupb1i.css';
import '../../css/k/karw7ebsh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y39lupb1i"/><path class="karw7ebsh"/><line x1="12" x2="12" y1="9" y2="15.5"/><line x1="10.5" x2="13.5" y1="18.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ebook"} {...others} />);
}

export default Component;
