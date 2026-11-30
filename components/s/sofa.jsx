import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b1nchdbox.css';
import '../../css/r/r7puio4nh.css';
import '../../css/v/v_dcrccnw.css';
import '../../css/u/ufy6av44x.css';
import '../../css/k/kf7nnvvft.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGkJlZceCI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b1nchdbox"/></mask><mask id="SVGdPXAtcLm" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="r7puio4nh"/></mask></defs><g mask="url(#SVGdPXAtcLm)"><g mask="url(#SVGkJlZceCI)"><path class="v_dcrccnw"/></g></g><g mask="url(#SVGdPXAtcLm)"><path class="ufy6av44x"/></g><path class="kf7nnvvft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:sofa"} {...others} />);
}

export default Component;
