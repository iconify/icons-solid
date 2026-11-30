import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xljqbbu1v.css';
import '../../css/m/mzmniv6cs.css';
import '../../css/e/emsqzn0mk.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGep8xpeen" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xljqbbu1v"/></mask></defs><g mask="url(#SVGep8xpeen)"><path class="mzmniv6cs"/></g><path class="emsqzn0mk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-lightning"} {...others} />);
}

export default Component;
