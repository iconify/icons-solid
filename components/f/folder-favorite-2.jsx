import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/i/i93bft00p.css';
import '../../css/n/n9109nbyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="i93bft00p"/><path class="n9109nbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-favorite-2"} {...others} />);
}

export default Component;
