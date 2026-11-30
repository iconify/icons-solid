import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/mmg80obje.css';
import '../../css/h/h3fe97ber.css';
import '../../css/l/lun3tmvkx.css';
import '../../css/k/k2o7mkbwh.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG96QgPdQJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mmg80obje"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h3fe97ber"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lun3tmvkx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k2o7mkbwh"/></g></mask><rect mask="url(#SVG96QgPdQJ)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:palm-tree-filled"} {...others} />);
}

export default Component;
