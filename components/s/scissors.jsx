import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/o/ovdkw9b0d.css';
import '../../css/u/ujtisbbrn.css';
import '../../css/v/v6eb9cs4f.css';
import '../../css/t/tw0vfpbvd.css';
import '../../css/e/eqnezwb5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGfQstIeEa" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ovdkw9b0d"/></mask></defs><g mask="url(#SVGfQstIeEa)"><path class="ujtisbbrn"/></g><g mask="url(#SVGfQstIeEa)"><path class="v6eb9cs4f"/></g><path class="tw0vfpbvd"/><path class="eqnezwb5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scissors"} {...others} />);
}

export default Component;
