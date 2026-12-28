import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h-ns4f5kw.css';
import '../../css/u/uk8rqdbpw.css';
import '../../css/r/rdlelinoj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h-ns4f5kw"/><path class="uk8rqdbpw"/><path class="rdlelinoj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:certificate"} {...others} />);
}

export default Component;
