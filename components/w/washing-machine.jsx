import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rcmsnebqv.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/w/w1nwilvxy.css';
import '../../css/h/h4ddc3rkd.css';
import '../../css/s/spd3d7bgi.css';
import '../../css/w/w6b5fqbhg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGTXPSgdcb" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rcmsnebqv"/></mask></defs><g mask="url(#SVGTXPSgdcb)" transform="translate(-.664 -.664)scale(1.083)"><path class="vz90_0bsl"/></g><g mask="url(#SVGTXPSgdcb)" transform="translate(-.664 -.664)scale(1.083)"><path class="w1nwilvxy"/></g><g mask="url(#SVGTXPSgdcb)" transform="translate(-.664 -.664)scale(1.083)"><path class="h4ddc3rkd"/></g><g mask="url(#SVGTXPSgdcb)" transform="translate(-.664 -.664)scale(1.083)"><path class="spd3d7bgi"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="w6b5fqbhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:washing-machine"} {...others} />);
}

export default Component;
