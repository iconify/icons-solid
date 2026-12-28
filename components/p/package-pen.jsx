import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zp83llt-s.css';
import '../../css/e/euqaobc4b.css';
import '../../css/a/awu_edbah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zp83llt-s"/><path class="euqaobc4b"/><path class="awu_edbah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:package-pen"} {...others} />);
}

export default Component;
