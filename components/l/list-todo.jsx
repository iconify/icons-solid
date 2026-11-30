import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/q/q-a-yac2f.css';
import '../../css/u/un4cr1bud.css';
import '../../css/t/tozpsrb6a.css';
import '../../css/s/s99sn0n2m.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGIdjhWc2k" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="q-a-yac2f"/></mask></defs><g mask="url(#SVGIdjhWc2k)"><path class="un4cr1bud"/></g><g mask="url(#SVGIdjhWc2k)"><path class="tozpsrb6a"/></g><path class="s99sn0n2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:list-todo"} {...others} />);
}

export default Component;
