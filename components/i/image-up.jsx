import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bh7it6-oh.css';
import '../../css/e/eicgv68cy.css';
import '../../css/c/cjeufchxw.css';
import '../../css/e/e_9e68b0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bh7it6-oh"/><path class="eicgv68cy"/><path class="cjeufchxw"/><path class="e_9e68b0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-up"} {...others} />);
}

export default Component;
