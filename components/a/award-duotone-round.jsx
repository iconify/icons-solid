import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ft5dv1b6b {
  fill: none;
}

.fzc62oiab {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 9a6 6 0 1 0 12 0A6 6 0 0 0 6 9m8 6l1.368 4.103a.828.828 0 0 1-1.157 1.003l-1.317-.659a2 2 0 0 0-1.788 0l-1.317.659a.828.828 0 0 1-1.157-1.003L10 15");
}

.rpf-yexro {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 15h2l1.368 4.103a.829.829 0 0 1-1.157 1.003l-1.317-.659a2 2 0 0 0-1.788 0l-1.317.659a.829.829 0 0 1-1.157-1.003L10 15za6 6 0 1 1 0-12a6 6 0 0 1 0 12");
}
</style><g class="ft5dv1b6b"><path class="rpf-yexro"/><path class="fzc62oiab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:award-duotone-round"} {...others} />);
}

export default Component;
