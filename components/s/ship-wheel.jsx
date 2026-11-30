import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/npvzqtb9t.css';
import '../../css/p/pm8z7wo2g.css';
import '../../css/k/kfdgg91bl.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="npvzqtb9t"/><path class="pm8z7wo2g"/><path class="kfdgg91bl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ship-wheel"} {...others} />);
}

export default Component;
