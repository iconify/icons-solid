import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gsn_rabla.css';
import '../../css/e/eiggpwb0w.css';
import '../../css/a/a447rsbdo.css';
import '../../css/p/p-imqbc1b.css';
import '../../css/n/no_58jbyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gsn_rabla"/><path class="eiggpwb0w"/><path class="a447rsbdo"/><path class="p-imqbc1b"/><path class="no_58jbyb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ladder"} {...others} />);
}

export default Component;
