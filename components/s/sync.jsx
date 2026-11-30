import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/f9y8wh6ai.css';
import '../../css/f/fhal7bc0m.css';
import '../../css/n/n2gthkb-p.css';
import '../../css/c/cjyceoxld.css';
import '../../css/b/b605ndb_l.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG1hGCsd8Z" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="f9y8wh6ai"/></mask></defs><g mask="url(#SVG1hGCsd8Z)"><path class="fhal7bc0m"/></g><g mask="url(#SVG1hGCsd8Z)"><path class="n2gthkb-p"/></g><path class="cjyceoxld"/><path class="b605ndb_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:sync"} {...others} />);
}

export default Component;
