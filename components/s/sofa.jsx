import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/auld6f8sa.css';
import '../../css/p/ptxggobka.css';
import '../../css/p/p3ngeknkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="auld6f8sa"/><path class="ptxggobka"/><path class="p3ngeknkd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sofa"} {...others} />);
}

export default Component;
