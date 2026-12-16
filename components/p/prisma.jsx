import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wslvevb6w.css';
import '../../css/q/qj6-gjbto.css';
import '../../css/e/edyz2bciq.css';
import '../../css/j/jdw4b2b4o.css';
import '../../css/c/cfbxgeb3s.css';
import '../../css/k/k_3bm7wpq.css';

const viewBox = {"width":263,"height":264};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6ONjfdgh)"><path clip-rule="evenodd" class="wslvevb6w"/><path clip-rule="evenodd" class="qj6-gjbto"/><path class="edyz2bciq"/><path class="jdw4b2b4o"/><path class="cfbxgeb3s"/></g><defs><clipPath id="SVG6ONjfdgh"><path class="k_3bm7wpq"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:prisma"} {...others} />);
}

export default Component;
